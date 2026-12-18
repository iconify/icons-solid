import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vjh7nkg-h.css';
import '../../css/l/lhd5fgb-p.css';
import '../../css/k/k6ygrzb2m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vjh7nkg-h"/><path class="lhd5fgb-p"/><path class="k6ygrzb2m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet-2"} {...others} />);
}

export default Component;
