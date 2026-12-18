import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciskmib3d.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/k/krtj2vz9d.css';
import '../../css/g/gm4ptvwny.css';
import '../../css/b/bca2tvx5k.css';
import '../../css/j/jcriyjjjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ciskmib3d"/><path class="dxon-mtqm"/><path class="krtj2vz9d"/><path class="gm4ptvwny"/><path class="bca2tvx5k"/><path class="jcriyjjjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:contrast"} {...others} />);
}

export default Component;
