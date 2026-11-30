import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wm3smab3c.css';
import '../../css/i/im9_o3bey.css';
import '../../css/z/zgs4a_b1f.css';
import '../../css/p/p-zdzrm9p.css';
import '../../css/h/hfu6tib2i.css';
import '../../css/b/b0y74talo.css';
import '../../css/b/bonttq6md.css';
import '../../css/c/ccaenufoq.css';
import '../../css/e/etlmw2b3c.css';
import '../../css/t/tqu7fccyg.css';
import '../../css/o/ojq3d2bwe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wm3smab3c"/><path class="im9_o3bey"/><path class="zgs4a_b1f"/><path class="p-zdzrm9p"/><path class="hfu6tib2i"/><path class="b0y74talo"/><path class="bonttq6md"/><path class="ccaenufoq"/><path class="etlmw2b3c"/><path class="tqu7fccyg"/><path class="ojq3d2bwe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:table-columns-split"} {...others} />);
}

export default Component;
