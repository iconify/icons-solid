import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nm628t75f.css';
import '../../css/k/kg6b9xb0e.css';
import '../../css/i/ivtp6weij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nm628t75f"/><path class="kg6b9xb0e"/><path class="ivtp6weij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-2-broken"} {...others} />);
}

export default Component;
