import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/cy7a3-bsk.css';
import '../../css/f/f44m6_e6r.css';
import '../../css/z/zb42obzuz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="cy7a3-bsk"/><path class="f44m6_e6r"/><path class="zb42obzuz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:files"} {...others} />);
}

export default Component;
