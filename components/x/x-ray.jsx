import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/j/j-heh34pv.css';
import '../../css/o/o9x7djb3a.css';
import '../../css/t/ttustcckc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="j-heh34pv"/><path class="o9x7djb3a"/><path class="ttustcckc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:x-ray"} {...others} />);
}

export default Component;
