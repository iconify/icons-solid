import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j2fwloyuv.css';
import '../../css/a/a6iglpzow.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="j2fwloyuv"/><path class="a6iglpzow"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:download-bar-down-duo-solid"} {...others} />);
}

export default Component;
