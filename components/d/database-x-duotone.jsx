import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/p/pxjwqg17d.css';
import '../../css/i/ioquswrux.css';
import '../../css/c/c-xjqg92t.css';
import '../../css/p/p2hdbu2-v.css';
import '../../css/h/hwqn26haq.css';
import '../../css/o/op6zivo_x.css';
import '../../css/a/apiw5qbyf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="pxjwqg17d"/><path class="ioquswrux"/><path class="c-xjqg92t"/><path class="p2hdbu2-v"/><path class="hwqn26haq"/><path class="op6zivo_x"/><path class="apiw5qbyf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:database-x-duotone"} {...others} />);
}

export default Component;
