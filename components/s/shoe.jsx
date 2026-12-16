import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/f/fp5cxmk5x.css';
import '../../css/w/wzrx-u1eb.css';
import '../../css/u/umwoyg3em.css';
import '../../css/x/x8cxki5ow.css';
import '../../css/g/gzeereevl.css';
import '../../css/k/kn6ik1w-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="fp5cxmk5x wm-shadow"/><path class="wzrx-u1eb"/><path class="umwoyg3em"/><path class="x8cxki5ow"/><path class="gzeereevl wm-shine"/><path class="kn6ik1w-e wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:shoe"} {...others} />);
}

export default Component;
