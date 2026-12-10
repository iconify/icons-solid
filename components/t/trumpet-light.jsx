import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b7e_g1bde.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="b7e_g1bde"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:trumpet-light"} {...others} />);
}

export default Component;
