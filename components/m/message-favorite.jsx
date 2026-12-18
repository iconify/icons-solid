import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1mjunbsu.css';
import '../../css/k/k9rhbibuo.css';
import '../../css/h/h01tyzbfu.css';
import '../../css/i/i4nvenbuy.css';
import '../../css/g/gu4011bpr.css';

const viewBox = {"width":24,"height":24};
const content = `<mask id="SVGhoMLceNn" class="n1mjunbsu"><path class="k9rhbibuo"/></mask><g class="h01tyzbfu"><path mask="url(#SVGhoMLceNn)" class="i4nvenbuy"/><path class="gu4011bpr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:message-favorite"} {...others} />);
}

export default Component;
