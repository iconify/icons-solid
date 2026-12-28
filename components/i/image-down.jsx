import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f7fowxqfi.css';
import '../../css/z/zs4xw-jvc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f7fowxqfi"/><path class="zs4xw-jvc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:image-down"} {...others} />);
}

export default Component;
