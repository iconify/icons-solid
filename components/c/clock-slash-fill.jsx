import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/aq5e1qq8x.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="aq5e1qq8x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:clock-slash-fill"} {...others} />);
}

export default Component;
