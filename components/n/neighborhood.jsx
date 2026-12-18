import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z8kxp-1jn.css';
import '../../css/b/b3sgx9bff.css';
import '../../css/v/vi53v1bez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z8kxp-1jn"/><path class="b3sgx9bff"/><circle class="vi53v1bez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:neighborhood"} {...others} />);
}

export default Component;
