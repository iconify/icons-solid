import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wpaz_gsnu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wpaz_gsnu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:serverless-logo"} {...others} />);
}

export default Component;
