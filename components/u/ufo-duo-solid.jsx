import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cvtn8ydmh.css';
import '../../css/w/wqly6jl3c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="cvtn8ydmh"/><path class="wqly6jl3c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:ufo-duo-solid"} {...others} />);
}

export default Component;
