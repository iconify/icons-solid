import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zc6iifbao.css';
import '../../css/w/wnvnudazu.css';
import '../../css/n/ndavkbnff.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="zc6iifbao"/><path class="wnvnudazu"/><path class="ndavkbnff"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:bath"} {...others} />);
}

export default Component;
