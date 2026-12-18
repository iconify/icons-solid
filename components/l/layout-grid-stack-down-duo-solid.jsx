import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/e/e6zf69buh.css';
import '../../css/l/l06hjub7r.css';
import '../../css/s/sfiwh-o_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="e6zf69buh"/><path class="l06hjub7r"/></g><path class="sfiwh-o_p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-down-duo-solid"} {...others} />);
}

export default Component;
