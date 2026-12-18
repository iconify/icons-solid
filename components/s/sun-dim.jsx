import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c226p3xqu.css';
import '../../css/z/znawirklr.css';
import '../../css/b/bdbo0cceg.css';
import '../../css/z/zd2-dk5sf.css';
import '../../css/d/d-akxnblg.css';
import '../../css/g/gokfa3bvz.css';
import '../../css/d/de7fk516i.css';
import '../../css/b/by898xb3y.css';
import '../../css/l/lxxoa3m7a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="c226p3xqu"/><path class="znawirklr"/><path class="bdbo0cceg"/><path class="zd2-dk5sf"/><path class="d-akxnblg"/><path class="gokfa3bvz"/><path class="de7fk516i"/><path class="by898xb3y"/><path class="lxxoa3m7a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sun-dim"} {...others} />);
}

export default Component;
