import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jh20_-blw.css';
import '../../css/x/x1s82312c.css';
import '../../css/z/zlql9ccie.css';
import '../../css/b/b7u0d7bpq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jh20_-blw"/><circle class="x1s82312c"/><circle class="zlql9ccie"/><path class="b7u0d7bpq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:melting"} {...others} />);
}

export default Component;
