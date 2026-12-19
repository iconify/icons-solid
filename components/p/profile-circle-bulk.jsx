import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jqvn0qugi.css';
import '../../css/g/g1mw3gnny.css';
import '../../css/h/hjoo1ec2y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jqvn0qugi"/><path class="g1mw3gnny"/><path class="hjoo1ec2y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:profile-circle-bulk"} {...others} />);
}

export default Component;
