import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/ppvfa4b2s.css';
import '../../css/b/b8-dkwo4t.css';
import '../../css/v/vybouiput.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/z/zan-rvb0w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ppvfa4b2s"/><path class="b8-dkwo4t"/><path class="vybouiput"/><path class="boz1ay-3b"/><path class="zan-rvb0w"/><path class="b8-dkwo4t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-music-duotone"} {...others} />);
}

export default Component;
