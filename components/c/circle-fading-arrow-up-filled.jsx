import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/c/czes8vbll.css';
import '../../css/g/ge2ibrbml.css';
import '../../css/d/dv6re0b-t.css';
import '../../css/i/ipigf65nl.css';
import '../../css/b/buti4kzbs.css';
import '../../css/l/lqrnvd9re.css';
import '../../css/b/br7wcdbyy.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGtj8dW66f" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="czes8vbll"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ge2ibrbml"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dv6re0b-t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ipigf65nl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="buti4kzbs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lqrnvd9re"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="br7wcdbyy"/></g></mask><rect mask="url(#SVGtj8dW66f)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-fading-arrow-up-filled"} {...others} />);
}

export default Component;
