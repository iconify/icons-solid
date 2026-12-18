import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rr62cmhnm.css';
import '../../css/q/q1t387b8a.css';
import '../../css/o/o-rztwbcn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rr62cmhnm"/><path class="q1t387b8a"/><path class="o-rztwbcn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:instagram-duo-solid"} {...others} />);
}

export default Component;
