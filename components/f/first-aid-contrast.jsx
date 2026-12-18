import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h-f1i3fzp.css';
import '../../css/u/uy8i-x-yx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h-f1i3fzp"/><path class="uy8i-x-yx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:first-aid-contrast"} {...others} />);
}

export default Component;
