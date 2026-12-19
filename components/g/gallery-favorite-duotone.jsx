import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/icz10ikhc.css';
import '../../css/g/gusl42k-i.css';
import '../../css/z/z6s9vkqnw.css';
import '../../css/b/beene2b4z.css';
import '../../css/q/q7k8f7bec.css';
import '../../css/v/v35a2acvt.css';
import '../../css/z/zakcunb5o.css';
import '../../css/s/siswo8bzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="icz10ikhc"/><path class="gusl42k-i"/><path class="z6s9vkqnw"/><path class="beene2b4z"/></g><path class="q7k8f7bec"/><path class="v35a2acvt"/><path class="zakcunb5o"/><path class="siswo8bzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-favorite-duotone"} {...others} />);
}

export default Component;
