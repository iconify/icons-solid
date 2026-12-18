import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ch28jmb4w.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/t/tg9x-ybvq.css';
import '../../css/u/uulo2fbua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ch28jmb4w"/><path class="sul8xtbfm"/><path class="tg9x-ybvq"/><path class="uulo2fbua"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:document-holder-add"} {...others} />);
}

export default Component;
