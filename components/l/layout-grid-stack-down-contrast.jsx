import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/i/iet5kdbjd.css';
import '../../css/n/nv9so-r7v.css';
import '../../css/n/n8lqkzesy.css';
import '../../css/s/s352ibbjl.css';
import '../../css/z/zklj9rboi.css';
import '../../css/v/v5roixqie.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="iet5kdbjd"/><path class="nv9so-r7v"/><path class="n8lqkzesy"/></g><path class="s352ibbjl"/><path class="zklj9rboi"/><path class="v5roixqie"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-down-contrast"} {...others} />);
}

export default Component;
