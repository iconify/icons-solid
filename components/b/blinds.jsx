import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/m1g2ioj7v.css';
import '../../css/b/bl3i94bzo.css';
import '../../css/l/lku_68zcw.css';
import '../../css/j/j494e9jjl.css';
import '../../css/u/uzpsy0t7d.css';
import '../../css/m/m4zrjfb3z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="m1g2ioj7v wm-shadow"/><path class="bl3i94bzo wm-shadow"/><path class="lku_68zcw"/><path class="j494e9jjl"/><path class="uzpsy0t7d"/><path class="m4zrjfb3z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:blinds"} {...others} />);
}

export default Component;
