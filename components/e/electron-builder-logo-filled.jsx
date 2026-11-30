import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jsg6hiv_b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jsg6hiv_b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:electron-builder-logo-filled"} {...others} />);
}

export default Component;
