import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dknu93bls.css';
import '../../css/d/dr0k8bchp.css';
import '../../css/e/edgfipssn.css';
import '../../css/n/n93uzxbng.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="dknu93bls"/><path class="dr0k8bchp"/><path class="edgfipssn"/><path class="n93uzxbng"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ve-1x1"} {...others} />);
}

export default Component;
