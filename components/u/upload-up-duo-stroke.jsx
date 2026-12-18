import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v0aicgbdr.css';
import '../../css/f/f77y7if9l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v0aicgbdr"/><path class="f77y7if9l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:upload-up-duo-stroke"} {...others} />);
}

export default Component;
