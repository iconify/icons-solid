import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y1tq_jblw.css';
import '../../css/e/ed7snpunz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y1tq_jblw"/><path class="ed7snpunz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:download-bar-down-contrast"} {...others} />);
}

export default Component;
