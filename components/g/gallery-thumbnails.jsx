import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q8ffr2b1g.css';
import '../../css/s/s5v8udb-x.css';
import '../../css/h/h8v_lrbkh.css';
import '../../css/l/l73g-ubqw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q8ffr2b1g"/><path class="s5v8udb-x"/><path class="h8v_lrbkh"/><path class="l73g-ubqw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gallery-thumbnails"} {...others} />);
}

export default Component;
