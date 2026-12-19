import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/updotqbkl.css';
import '../../css/k/k377wv3me.css';
import '../../css/n/nc5jv0bhh.css';
import '../../css/n/n8fqey0jw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="updotqbkl"/><circle class="k377wv3me"/><circle class="nc5jv0bhh"/><circle class="n8fqey0jw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:filters"} {...others} />);
}

export default Component;
