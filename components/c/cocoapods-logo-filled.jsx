import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d141nubij.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d141nubij"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cocoapods-logo-filled"} {...others} />);
}

export default Component;
