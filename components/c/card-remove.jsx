import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wwa3ysbke.css';
import '../../css/r/rijno-51k.css';
import '../../css/f/flqp75kor.css';
import '../../css/u/u6su0_dee.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wwa3ysbke"/><path class="rijno-51k"/><path class="flqp75kor"/><path class="u6su0_dee"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-remove"} {...others} />);
}

export default Component;
