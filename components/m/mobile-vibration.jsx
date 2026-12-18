import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g0ckn1bkw.css';
import '../../css/b/bd5wvw-rb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g0ckn1bkw"/><path class="bd5wvw-rb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mobile-vibration"} {...others} />);
}

export default Component;
