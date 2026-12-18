import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j5759ybwy.css';
import '../../css/v/vb4h6pmuv.css';
import '../../css/w/wughtdb7x.css';
import '../../css/g/gexeqdtki.css';
import '../../css/w/wqu7cv6dt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j5759ybwy"/><path class="vb4h6pmuv"/><circle class="wughtdb7x"/><circle class="gexeqdtki"/><circle class="wqu7cv6dt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:watermelon"} {...others} />);
}

export default Component;
