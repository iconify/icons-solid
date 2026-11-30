import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zbj-5lb9k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zbj-5lb9k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:quarto-logo-filled"} {...others} />);
}

export default Component;
