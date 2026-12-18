import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/o/o7vx4zbia.css';
import '../../css/z/zncb-tbqk.css';
import '../../css/k/kjew5knkp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="o7vx4zbia"/><path class="zncb-tbqk"/></g><path class="kjew5knkp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:pencil-scale-duo-solid"} {...others} />);
}

export default Component;
