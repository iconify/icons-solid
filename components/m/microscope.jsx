import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xzy-62b9f.css';
import '../../css/g/g1pqm2s4y.css';
import '../../css/k/kh7pbpbbp.css';
import '../../css/v/vru1a9bxa.css';
import '../../css/y/y8k399byy.css';
import '../../css/b/b-1_68bhs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xzy-62b9f"/><path class="g1pqm2s4y"/><path class="kh7pbpbbp"/><path class="vru1a9bxa"/><path class="y8k399byy"/><path class="b-1_68bhs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:microscope"} {...others} />);
}

export default Component;
