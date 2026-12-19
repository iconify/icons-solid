import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i974pqvur.css';
import '../../css/l/lelsvyb5i.css';
import '../../css/h/h8d-lfb7r.css';
import '../../css/h/h6bfiwb1u.css';
import '../../css/c/c9gg_fffs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i974pqvur"/><path class="lelsvyb5i"/><path class="h8d-lfb7r"/><path class="h6bfiwb1u"/><path class="c9gg_fffs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blend-2"} {...others} />);
}

export default Component;
