import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc4t18bgd.css';
import '../../css/t/t_2lkqbxb.css';
import '../../css/o/ows2dmabc.css';
import '../../css/p/py724ccgg.css';
import '../../css/f/fxtxbz11j.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/enpbdpbgi.css';
import '../../css/c/cdr6lwpbd.css';
import '../../css/f/f1-sd7bqt.css';
import '../../css/g/ge6pl5b7t.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><path id="SVGEaxUxCAt" class="bc4t18bgd"/></defs><g class="t_2lkqbxb"><path class="ows2dmabc wm-shadow"/><path class="py724ccgg"/><path class="fxtxbz11j"/><use href="#SVGEaxUxCAt" class="d2kvgvbvc"/><path class="enpbdpbgi"/><use href="#SVGEaxUxCAt" class="d2kvgvbvc"/><path class="cdr6lwpbd"/><path class="f1-sd7bqt wm-shine"/><path class="ge6pl5b7t wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:folder-output"} {...others} />);
}

export default Component;
