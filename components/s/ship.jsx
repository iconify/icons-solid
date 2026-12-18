import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ak3rnzb6e.css';
import '../../css/q/qqyft6ipz.css';
import '../../css/o/obu6u-phd.css';
import '../../css/p/puc76rbqt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ak3rnzb6e"/><path class="qqyft6ipz"/><path class="obu6u-phd"/><path class="puc76rbqt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ship"} {...others} />);
}

export default Component;
