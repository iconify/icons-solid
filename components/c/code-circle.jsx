import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd4cu32sh.css';
import '../../css/z/z8b7mjkdd.css';
import '../../css/u/uhvde7y9t.css';
import '../../css/z/zu0zy-baf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vd4cu32sh"/><path class="z8b7mjkdd"/><path class="uhvde7y9t"/><path class="zu0zy-baf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:code-circle"} {...others} />);
}

export default Component;
