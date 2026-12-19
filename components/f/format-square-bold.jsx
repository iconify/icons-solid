import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kh2gyu8-q.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kh2gyu8-q"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:format-square-bold"} {...others} />);
}

export default Component;
