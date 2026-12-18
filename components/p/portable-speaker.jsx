import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/krcycpb4y.css';
import '../../css/o/owc8tuejm.css';
import '../../css/v/v81fvrbab.css';
import '../../css/x/xwp5w94ry.css';
import '../../css/i/imakclbbz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="krcycpb4y"/><path class="owc8tuejm"/><circle class="v81fvrbab"/><circle class="xwp5w94ry"/><circle class="imakclbbz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:portable-speaker"} {...others} />);
}

export default Component;
