import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xbbjul4pi.css';
import '../../css/m/m4xa_nbcg.css';
import '../../css/m/mch2v9nke.css';
import '../../css/q/qtngwvhlo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xbbjul4pi"/><path class="m4xa_nbcg"/><path class="mch2v9nke"/><path class="qtngwvhlo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wand"} {...others} />);
}

export default Component;
