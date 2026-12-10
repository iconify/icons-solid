import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/iooxlhb5a.css';
import '../../css/i/iygr703ko.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="iooxlhb5a"/><path class="iygr703ko"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:gift-card-duotone"} {...others} />);
}

export default Component;
