import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j-h9-dbpo.css';
import '../../css/o/o5990ikpe.css';
import '../../css/f/f5rs8pbpq.css';
import '../../css/g/g3jbawsdj.css';
import '../../css/l/lgcwqzuid.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="j-h9-dbpo"/><path class="o5990ikpe"/><path class="f5rs8pbpq"/><path class="g3jbawsdj"/><path class="lgcwqzuid"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:petri-dish"} {...others} />);
}

export default Component;
