import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ekhbsr3kw.css';
import '../../css/f/fzmb-cchx.css';
import '../../css/f/frs2m3bqb.css';
import '../../css/f/fmkpy5m9r.css';
import '../../css/a/amk9v-b0c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ekhbsr3kw"/><path class="fzmb-cchx"/><path class="frs2m3bqb"/><path class="fmkpy5m9r"/><path class="amk9v-b0c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-fork"} {...others} />);
}

export default Component;
