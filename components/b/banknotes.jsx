import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gvkrzeb2o.css';
import '../../css/f/f7iu8ftny.css';
import '../../css/h/hisslq0en.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="gvkrzeb2o"/><path class="f7iu8ftny"/><path class="hisslq0en"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:banknotes"} {...others} />);
}

export default Component;
