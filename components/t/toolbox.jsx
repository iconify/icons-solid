import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cvwsklogt.css';
import '../../css/r/r3_42jbny.css';
import '../../css/m/muwv2bcow.css';
import '../../css/c/c6vpaccya.css';
import '../../css/s/s6hhn074e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cvwsklogt"/><path class="r3_42jbny"/><path class="muwv2bcow"/><path class="c6vpaccya"/><path class="s6hhn074e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:toolbox"} {...others} />);
}

export default Component;
