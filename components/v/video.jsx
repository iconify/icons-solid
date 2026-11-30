import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/szw936n8f.css';
import '../../css/g/gncw1djra.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="szw936n8f"/><path class="gncw1djra"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:video"} {...others} />);
}

export default Component;
