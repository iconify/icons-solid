import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c7ci2z9dg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c7ci2z9dg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:revealjs-logo-filled"} {...others} />);
}

export default Component;
