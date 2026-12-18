import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/d/dyj2z-b8y.css';
import '../../css/c/crmj8bc0z.css';
import '../../css/e/ei4dwhb_k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="dyj2z-b8y"/><path class="crmj8bc0z"/></g><path class="ei4dwhb_k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-left-duo-solid"} {...others} />);
}

export default Component;
