import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/funitfb3s.css';
import '../../css/u/u236rkbrm.css';
import '../../css/i/ie2ip7b9v.css';
import '../../css/z/zna8qxkbo.css';
import '../../css/e/evju6ze6g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="funitfb3s wm-shadow"/><path class="u236rkbrm wm-shadow"/><path class="ie2ip7b9v"/><path class="zna8qxkbo"/><path class="evju6ze6g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avatar-monster-horns"} {...others} />);
}

export default Component;
