import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x8mmebswj.css';
import '../../css/f/f00cqtphf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="x8mmebswj"/><path class="f00cqtphf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:home-simple-duo-solid"} {...others} />);
}

export default Component;
