import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cb-ch558w.css';
import '../../css/g/gofck-bif.css';
import '../../css/c/cuwbmqpep.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cb-ch558w"/><path class="gofck-bif"/><path class="cuwbmqpep"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:more-2-outline"} {...others} />);
}

export default Component;
